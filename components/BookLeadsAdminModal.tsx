import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  AlertCircle,
  Download,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { ADMIN_EMAIL, auth, googleProvider } from '../firebase';
import {
  BookLeadRecord,
  deleteBookLead,
  exportBookLeadsToCsv,
  fetchBookLeads,
  formatLeadDate,
} from '../services/bookLeadsService';

interface BookLeadsAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookLeadsAdminModal: React.FC<BookLeadsAdminModalProps> = ({ isOpen, onClose }) => {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [leads, setLeads] = useState<BookLeadRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const isAuthorizedAdmin = Boolean(
    user && user.email && user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase() && user.emailVerified
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadLeads = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await fetchBookLeads();
      setLeads(data);
    } catch (err) {
      setErrorMsg(
        'No se pudo cargar la lista de suscriptores. Verificá que iniciaste sesión con la cuenta administradora.'
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen || !authReady) return;
    if (isAuthorizedAdmin) {
      void loadLeads();
    } else {
      setLeads([]);
    }
  }, [isOpen, authReady, isAuthorizedAdmin, loadLeads]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setErrorMsg(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      if (!message.includes('popup-closed-by-user')) {
        setErrorMsg('No se pudo completar el inicio de sesión con Google. Intentá nuevamente.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    setErrorMsg(null);
    setLeads([]);
    await signOut(auth);
  };

  const handleDelete = async (leadId: string) => {
    setDeletingId(leadId);
    setErrorMsg(null);
    try {
      await deleteBookLead(leadId);
      setLeads((prev) => prev.filter((item) => item.id !== leadId));
      setConfirmDeleteId(null);
    } catch (err) {
      setErrorMsg('No se pudo eliminar el registro.');
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

  const filteredLeads = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter(
      (lead) =>
        lead.name.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.source.toLowerCase().includes(q)
    );
  }, [leads, searchTerm]);

  const last7DaysCount = useMemo(() => {
    const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return leads.filter((l) => l.createdAt && l.createdAt.getTime() >= cutoff).length;
  }, [leads]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-leads-title"
    >
      <div className="relative w-full max-w-4xl max-h-[88vh] flex flex-col rounded-lg bg-[#120F0C] border border-[#D4AA6A]/40 text-[#EFECE6] shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#D4AA6A]/20 bg-[#18130E]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-md bg-[#D4AA6A]/15 border border-[#D4AA6A]/35 flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 text-[#E2B665]" />
            </div>
            <div className="min-w-0">
              <h2
                id="admin-leads-title"
                className="font-display text-base sm:text-lg font-bold text-[#FFFFFF] truncate"
              >
                Panel de Suscriptores · Bastón Bonafont
              </h2>
              <p className="text-xs font-sans text-[#B8AFA3] truncate">
                Acceso privado para consultar y exportar tu base de correos en CSV
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel"
            className="w-9 h-9 rounded-md border border-[#D4AA6A]/25 hover:border-[#D4AA6A] text-[#C8C0B4] hover:text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {!authReady ? (
            <div className="py-16 text-center text-sm text-[#B8AFA3] font-sans">
              Verificando sesión...
            </div>
          ) : !user ? (
            <div className="max-w-md mx-auto py-10 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#D4AA6A]/15 border border-[#D4AA6A]/35 flex items-center justify-center mb-4">
                <Lock className="w-5 h-5 text-[#E2B665]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#FFFFFF]">
                Acceso exclusivo de administración
              </h3>
              <p className="mt-2 text-sm font-sans text-[#C8C0B4] leading-relaxed">
                Los correos de quienes descargan el libro gratuito están protegidos. Iniciá sesión con la cuenta de Google de la Academia para ver la lista y descargar el archivo CSV.
              </p>

              {errorMsg && (
                <div className="mt-4 p-3 rounded-md bg-red-950/60 border border-red-400/35 text-xs text-red-200 flex items-center gap-2 text-left">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-300" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="button"
                disabled={authLoading}
                onClick={handleGoogleSignIn}
                className="mt-6 w-full min-h-[48px] px-6 py-3 bg-[#D4AA6A] hover:bg-[#E7C284] disabled:opacity-60 text-[#120E0A] font-display text-sm font-extrabold tracking-wide rounded-md inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{authLoading ? 'Abriendo Google...' : 'Ingresar con Google'}</span>
              </button>
            </div>
          ) : !isAuthorizedAdmin ? (
            <div className="max-w-md mx-auto py-10 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-red-950/60 border border-red-400/35 flex items-center justify-center mb-4">
                <AlertCircle className="w-5 h-5 text-red-300" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#FFFFFF]">
                Cuenta sin permisos de administrador
              </h3>
              <p className="mt-2 text-sm font-sans text-[#C8C0B4] leading-relaxed">
                Iniciaste sesión como <span className="text-[#FFFFFF] font-semibold">{user.email}</span>. Solo la cuenta titular de la Academia puede acceder a la base de suscriptores.
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-6 min-h-[44px] px-5 py-2.5 border border-[#D4AA6A]/45 hover:bg-[#D4AA6A]/15 text-[#E8C582] font-display text-sm font-bold rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Cambiar de cuenta</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Top Stats & Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-[#1A140F] border border-[#D4AA6A]/20 rounded-md p-4">
                  <p className="text-xs font-display uppercase tracking-wider text-[#B8AFA3]">
                    Total suscriptores
                  </p>
                  <p className="mt-1 font-criolloDisplay text-3xl font-bold text-[#E8C582] tabular-nums">
                    {leads.length}
                  </p>
                </div>
                <div className="bg-[#1A140F] border border-[#D4AA6A]/20 rounded-md p-4">
                  <p className="text-xs font-display uppercase tracking-wider text-[#B8AFA3]">
                    Últimos 7 días
                  </p>
                  <p className="mt-1 font-criolloDisplay text-3xl font-bold text-[#FFFFFF] tabular-nums">
                    {last7DaysCount}
                  </p>
                </div>
                <div className="bg-[#1A140F] border border-[#D4AA6A]/20 rounded-md p-4 flex flex-col justify-between">
                  <p className="text-xs font-display uppercase tracking-wider text-[#B8AFA3]">
                    Sesión activa
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="text-xs font-sans text-[#E5DFD5] truncate">{user.email}</span>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="text-xs font-display font-semibold text-[#D4AA6A] hover:underline inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Salir
                    </button>
                  </div>
                </div>
              </div>

              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#A3988A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar por correo o nombre..."
                    className="w-full min-h-[44px] pl-9 pr-3 py-2 bg-[#1A140F] border border-[#D4AA6A]/25 focus:border-[#D4AA6A] rounded-md text-sm font-sans text-[#FFFFFF] placeholder:text-[#8E8477] outline-none"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void loadLeads()}
                    disabled={loading}
                    className="min-h-[44px] px-3.5 py-2 border border-[#D4AA6A]/35 hover:border-[#D4AA6A] text-[#E5DFD5] font-display text-xs font-bold rounded-md inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                    <span>Actualizar</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => exportBookLeadsToCsv(filteredLeads)}
                    disabled={filteredLeads.length === 0}
                    className="min-h-[44px] px-4 py-2 bg-[#D4AA6A] hover:bg-[#E7C284] disabled:opacity-45 text-[#120E0A] font-display text-xs sm:text-sm font-extrabold rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>Exportar CSV ({filteredLeads.length})</span>
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-md bg-red-950/60 border border-red-400/35 text-xs text-red-200 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-300" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Table */}
              <div className="border border-[#D4AA6A]/20 rounded-md overflow-hidden bg-[#16110D]">
                {loading && leads.length === 0 ? (
                  <div className="py-12 text-center text-sm font-sans text-[#B8AFA3]">
                    Cargando suscriptores...
                  </div>
                ) : filteredLeads.length === 0 ? (
                  <div className="py-12 text-center text-sm font-sans text-[#B8AFA3]">
                    {leads.length === 0
                      ? 'Todavía no hay suscriptores registrados. Cuando alguien descargue Bastón Bonafont aparecerá acá.'
                      : 'No encontramos coincidencias para tu búsqueda.'}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#D4AA6A]/20 bg-[#1D1711] text-[11px] font-display uppercase tracking-wider text-[#C7B494]">
                          <th className="py-3 px-4">Correo electrónico</th>
                          <th className="py-3 px-4 hidden md:table-cell">Nombre</th>
                          <th className="py-3 px-4 hidden sm:table-cell">Fecha</th>
                          <th className="py-3 px-4 text-right">Acción</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#D4AA6A]/10 text-sm font-sans">
                        {filteredLeads.map((lead) => (
                          <tr key={lead.id} className="hover:bg-[#D4AA6A]/5 transition-colors">
                            <td className="py-3 px-4 font-medium text-[#FFFFFF] break-all">
                              {lead.email}
                            </td>
                            <td className="py-3 px-4 text-[#C8C0B4] whitespace-nowrap hidden md:table-cell">
                              {lead.name || '—'}
                            </td>
                            <td className="py-3 px-4 text-xs text-[#A89E91] whitespace-nowrap hidden sm:table-cell tabular-nums">
                              {formatLeadDate(lead.createdAt)}
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              {confirmDeleteId === lead.id ? (
                                <span className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    disabled={deletingId === lead.id}
                                    onClick={() => void handleDelete(lead.id)}
                                    className="px-2 py-1 text-xs font-display font-bold rounded bg-red-600 hover:bg-red-500 text-white cursor-pointer"
                                  >
                                    {deletingId === lead.id ? '...' : 'Borrar'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="px-2 py-1 text-xs font-display text-[#C8C0B4] hover:text-white cursor-pointer"
                                  >
                                    Cancelar
                                  </button>
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(lead.id)}
                                  aria-label={`Eliminar registro de ${lead.email}`}
                                  className="p-1.5 text-[#9E9486] hover:text-red-300 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookLeadsAdminModal;
