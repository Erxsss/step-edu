"use client";
import { useUser } from "@/providers/AuthProviders";
import { ChangeEvent, useEffect, useState } from "react";
type note = {
  id: string;
  note: string;
};
export default function Home() {
  const user = useUser();
  console.log(user);
  const [notes, setNotes] = useState<note[]>([]);
  const [currentNote, setCurrentNote] = useState("");
  const changeInputValue = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setCurrentNote(value);
  };
  const createNote = async () => {
    await fetch(`/api/notes/${user?.id}`, {
      method: "POST",
      body: JSON.stringify({
        note: currentNote,
      }),
    });
  };
  useEffect(() => {
    const fetchAllNotes = async () => {
      const res = await fetch(`/api/notes/${user?.id}`);
      const data = await res.json();
      setNotes(data);
    };
    fetchAllNotes();
  }, []);
  console.log(notes);
  return (
    <div>
      <input type="text" onChange={(e) => changeInputValue(e)} />
      <button onClick={createNote}>create</button>
    </div>
  );
}
