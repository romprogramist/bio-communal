"use client";

import { useState, useCallback, createContext, useContext, ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Modal from "@/components/Modal";
import ContactOptions from "@/components/ContactOptions";
import FloatingButtons from "@/components/FloatingButtons";

type ShellContextType = {
  openForm: (serviceId?: string) => void;
};

const ShellContext = createContext<ShellContextType>({
  openForm: () => {},
});

export function useShell() {
  return useContext(ShellContext);
}

export default function ClientShell({ children }: { children: ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState<string | undefined>();
  const openForm = useCallback((serviceId?: string) => {
    setModalService(serviceId);
    setModalOpen(true);
  }, []);

  return (
    <ShellContext.Provider value={{ openForm }}>
      <Navbar onOpenForm={() => openForm()} />
      {children}
      <FloatingButtons />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        <h3 className="font-heading text-xl font-bold mb-6">Свяжитесь с нами</h3>
        <ContactOptions serviceId={modalService} source="header" />
      </Modal>
    </ShellContext.Provider>
  );
}
