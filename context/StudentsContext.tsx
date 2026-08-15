import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Student = {
  id: string;
  nombre: string;
};

type StudentsContextType = {
  students: Student[];
  addStudent: (nombre: string) => void;
};

const StudentsContext = createContext<StudentsContextType | undefined>(undefined);

const INITIAL_STUDENTS: Student[] = [
  { id: '1', nombre: 'Pablo René Lémus García' },
  { id: '2', nombre: 'María José Pérez López' },
  { id: '3', nombre: 'Carlos Andrés Ramírez Ruiz' },
  { id: '4', nombre: 'Ana Lucía Gómez Castillo' },
];

export function StudentsProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);

  const addStudent = (nombre: string) => {
    const trimmed = nombre.trim();
    if (trimmed.length === 0) return;
    setStudents((prev) => [...prev, { id: Date.now().toString(), nombre: trimmed }]);
  };

  return (
    <StudentsContext.Provider value={{ students, addStudent }}>
      {children}
    </StudentsContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentsContext);
  if (!context) {
    throw new Error('useStudents debe usarse dentro de un StudentsProvider');
  }
  return context;
}
