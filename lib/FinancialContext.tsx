"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface FinancialContextType {
  transactionData: any | null;
  setTransactionData: (data: any) => void;
  gmailAuthenticated: boolean;
  setGmailAuthenticated: (status: boolean) => void;
  checkGmailStatus: () => Promise<void>;
  loadingGmailStatus: boolean;
}

const FinancialContext = createContext<FinancialContextType>({} as FinancialContextType);

export function useFinancial() {
  return useContext(FinancialContext);
}

export function FinancialProvider({ children }: { children: ReactNode }) {
  const [transactionData, setTransactionDataState] = useState<any | null>(null);
  const [gmailAuthenticated, setGmailAuthenticated] = useState(false);
  const [loadingGmailStatus, setLoadingGmailStatus] = useState(true);

  // Sync state from localStorage on load
  useEffect(() => {
    const stored = localStorage.getItem('pdfTransactionData');
    if (stored) {
      try {
        setTransactionDataState(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse cached transaction data', e);
      }
    }
    checkGmailStatus();
  }, []);

  const setTransactionData = (data: any) => {
    setTransactionDataState(data);
    if (data) {
      localStorage.setItem('pdfTransactionData', JSON.stringify(data));
    } else {
      localStorage.removeItem('pdfTransactionData');
    }
  };

  const checkGmailStatus = async () => {
    try {
      const res = await fetch('/api/gmail/status');
      const data = await res.json();
      setGmailAuthenticated(!!data.authenticated);
    } catch (error) {
      console.error('Failed to check Gmail status:', error);
      setGmailAuthenticated(false);
    } finally {
      setLoadingGmailStatus(false);
    }
  };

  return (
    <FinancialContext.Provider value={{
      transactionData,
      setTransactionData,
      gmailAuthenticated,
      setGmailAuthenticated,
      checkGmailStatus,
      loadingGmailStatus
    }}>
      {children}
    </FinancialContext.Provider>
  );
}
