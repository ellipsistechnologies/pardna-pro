
import React from 'react';
import { THEME } from '../constants';
import { LucideIcon } from 'lucide-react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = "", onClick }) => (
  <div 
    onClick={onClick}
    className={`${THEME.card} rounded-3xl ${onClick ? 'cursor-pointer active:scale-[0.98]' : ''} ${className}`}
  >
    {children}
  </div>
);

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  icon?: LucideIcon;
  loading?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({ children, onClick, className = "", disabled, icon: Icon, loading }) => (
  <button 
    onClick={onClick}
    disabled={disabled || loading}
    className={`w-full py-4 rounded-full font-bold text-base tracking-wide flex items-center justify-center gap-2 transition-all duration-200 active:scale-95 ${THEME.accentBg} ${THEME.accentText} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : 'shadow-[0_0_20px_rgba(212,244,88,0.3)]'}`}
  >
    {loading ? (
      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
    ) : (
      <>
        {Icon && <Icon size={20} />}
        {children}
      </>
    )}
  </button>
);

export const IconButton: React.FC<{ icon: LucideIcon; onClick?: () => void; className?: string }> = ({ icon: Icon, onClick, className = "" }) => (
  <button 
    onClick={onClick}
    className={`p-3 rounded-full bg-white/5 text-white hover:bg-white/10 active:scale-90 transition-all ${className}`}
  >
    <Icon size={20} strokeWidth={2} />
  </button>
);

export const SectionHeader: React.FC<{ title: string; action?: string; onAction?: () => void }> = ({ title, action, onAction }) => (
  <div className="flex justify-between items-center px-2 mb-4">
    <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
    {action && <button onClick={onAction} className="text-sm text-neutral-500 hover:text-white transition-colors">{action}</button>}
  </div>
);
