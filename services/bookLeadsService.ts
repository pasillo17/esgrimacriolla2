import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  Timestamp,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';

export const BOOK_LEADS_COLLECTION = 'book_leads';
export const BASTON_BOOK_ID = 'baston-bonafont';

export interface BookLeadRecord {
  id: string;
  name: string;
  email: string;
  bookId: string;
  source: string;
  createdAt: Date | null;
}

export interface SubmitBookLeadInput {
  email: string;
  name?: string;
  source?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLeadEmail(email: string): string | null {
  const cleanEmail = email.trim().toLowerCase();
  if (!EMAIL_REGEX.test(cleanEmail) || cleanEmail.length < 5 || cleanEmail.length > 160) {
    return 'Ingresá un correo electrónico válido (por ejemplo: nombre@correo.com).';
  }
  return null;
}

export async function submitBookLead(input: SubmitBookLeadInput): Promise<{
  id: string;
  email: string;
}> {
  const cleanEmail = input.email.trim().toLowerCase();
  const cleanName = (input.name || '').trim().slice(0, 100);
  const cleanSource = (input.source || 'catalogo-libros').trim().slice(0, 60);

  const validationError = validateLeadEmail(cleanEmail);
  if (validationError) {
    throw new Error(validationError);
  }

  const payload: Record<string, unknown> = {
    email: cleanEmail,
    bookId: BASTON_BOOK_ID,
    source: cleanSource,
    createdAt: serverTimestamp(),
  };
  if (cleanName) {
    payload.name = cleanName;
  }

  try {
    const docRef = await addDoc(collection(db, BOOK_LEADS_COLLECTION), payload);
    return {
      id: docRef.id,
      email: cleanEmail,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, BOOK_LEADS_COLLECTION);
  }
}

export async function fetchBookLeads(): Promise<BookLeadRecord[]> {
  if (!auth.currentUser) {
    throw new Error('Necesitás iniciar sesión como administrador.');
  }

  try {
    const leadsQuery = query(
      collection(db, BOOK_LEADS_COLLECTION),
      where('bookId', '==', BASTON_BOOK_ID),
      limit(500)
    );
    const snapshot = await getDocs(leadsQuery);
    const records: BookLeadRecord[] = snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      const rawCreatedAt = data.createdAt;
      let createdAt: Date | null = null;
      if (rawCreatedAt instanceof Timestamp) {
        createdAt = rawCreatedAt.toDate();
      } else if (rawCreatedAt && typeof rawCreatedAt.toDate === 'function') {
        createdAt = rawCreatedAt.toDate();
      }

      return {
        id: docSnap.id,
        name: typeof data.name === 'string' ? data.name : '',
        email: typeof data.email === 'string' ? data.email : '',
        bookId: typeof data.bookId === 'string' ? data.bookId : BASTON_BOOK_ID,
        source: typeof data.source === 'string' ? data.source : 'catalogo-libros',
        createdAt,
      };
    });

    records.sort((a, b) => {
      const timeA = a.createdAt ? a.createdAt.getTime() : 0;
      const timeB = b.createdAt ? b.createdAt.getTime() : 0;
      return timeB - timeA;
    });

    return records;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, BOOK_LEADS_COLLECTION);
  }
}

export async function deleteBookLead(leadId: string): Promise<void> {
  if (!auth.currentUser) {
    throw new Error('Necesitás iniciar sesión como administrador.');
  }

  const path = `${BOOK_LEADS_COLLECTION}/${leadId}`;
  try {
    await deleteDoc(doc(db, BOOK_LEADS_COLLECTION, leadId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

function escapeCsvCell(value: string): string {
  const sanitized = value.replace(/\r?\n/g, ' ');
  if (/[",;]/.test(sanitized)) {
    return `"${sanitized.replace(/"/g, '""')}"`;
  }
  return sanitized;
}

export function formatLeadDate(date: Date | null): string {
  if (!date) return 'Recién registrado';
  return new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function exportBookLeadsToCsv(leads: BookLeadRecord[]): void {
  const headers = ['Email', 'Nombre', 'Libro', 'Origen', 'Fecha'];
  const rows = leads.map((lead) => [
    escapeCsvCell(lead.email),
    escapeCsvCell(lead.name || ''),
    escapeCsvCell('Bastón Bonafont (Gratis)'),
    escapeCsvCell(lead.source),
    escapeCsvCell(lead.createdAt ? lead.createdAt.toISOString() : ''),
  ]);

  const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const dateStamp = new Date().toISOString().slice(0, 10);

  const link = document.createElement('a');
  link.href = url;
  link.download = `suscriptores-baston-bonafont-${dateStamp}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
