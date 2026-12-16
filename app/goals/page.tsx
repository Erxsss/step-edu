"use client";
import { useUser } from "@/providers/AuthProviders";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
type goal = {
  id: string;
  name: string;
  timeline: string;
  isDone: boolean;
};
type subgoal = {
  id: string;
  name: string;
  isDone: boolean;
};
export default function Home() {
  const user = useUser();
  if (!user) redirect("/login");
  console.log(user);
  const [selectedGoalId, setSelectedGoalId] = useState();
  const [goals, setGoals] = useState<goal[]>([]);
  const [subgoals, setSubGoals] = useState<subgoal[]>([]);
  const [input, setInput] = useState({
    name: "test",
    timeline: "test",
    description: "test",
  });
  const [subInput, setSubInput] = useState({
    name: "test",
  });
  useEffect(() => {
    const fetchGoals = async () => {
      const res = await fetch(`/api/goal/${user.id}`);
      const data = await res.json();
      setGoals(data);
    };
    fetchGoals();
  }, []);
  const createGoal = async () => {
    await fetch(`/api/goal/${user.id}`, {
      method: "POST",
      body: JSON.stringify({
        name: input.name,
        timeline: input.timeline,
        description: input.description,
      }),
    });
  };
  const createSubGoal = async () => {
    await fetch(`/api/subgoals/LDNEjeIWs1ZjVIauTzlE6`, {
      method: "POST",
      body: JSON.stringify({
        name: subInput.name,
      }),
    });
  };
  console.log(goals);
  return (
    <div>
      <button onClick={() => createGoal()}>create</button>
      <button onClick={() => createSubGoal()}>createss</button>
    </div>
  );
}
