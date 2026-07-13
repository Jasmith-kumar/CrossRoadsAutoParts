import { createContext, useContext, useState, ReactNode } from 'react';

export type QuoteData = {
  partName?: string;
  partNumber?: string;
  year?: string;
  make?: string;
  model?: string;
  category?: string;
};

interface QuoteContextType {
  isOpen: boolean;
  quoteData: QuoteData | null;
  openQuoteModal: (data?: QuoteData) => void;
  closeQuoteModal: () => void;
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [quoteData, setQuoteData] = useState<QuoteData | null>(null);

  const openQuoteModal = (data?: QuoteData) => {
    setQuoteData(data || null);
    setIsOpen(true);
  };

  const closeQuoteModal = () => {
    setIsOpen(false);
    setTimeout(() => setQuoteData(null), 300); // Clear after animation
  };

  return (
    <QuoteContext.Provider value={{ isOpen, quoteData, openQuoteModal, closeQuoteModal }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (context === undefined) {
    throw new Error('useQuote must be used within a QuoteProvider');
  }
  return context;
}
