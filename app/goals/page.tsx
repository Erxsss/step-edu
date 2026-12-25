"use client";
import { useUser } from "@/providers/AuthProviders";
import { redirect } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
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
    name: "",
    timeline: "",
    description: "",
  });
  const [subInput, setSubInput] = useState({
    name: "",
  });
  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    if (name == "name") {
      setInput((prev) => ({ ...prev, name: value }));
    }
    if (name == "timeline") {
      setInput((prev) => ({ ...prev, timeline: value }));
    }
    if (name == "description") {
      setInput((prev) => ({ ...prev, description: value }));
    }
  };
  const fetchGoals = async () => {
    const res = await fetch(`/api/goal/${user.id}`);
    const data = await res.json();
    setGoals(data);
  };
  useEffect(() => {
    const fetchGoals = async () => {
      const res = await fetch(`/api/goal/${user.id}`);
      const data = await res.json();
      setGoals(data);
    };
    fetchGoals();
  }, []);
  const createGoal = async () => {
    const res = await fetch(`/api/goal/${user.id}`, {
      method: "POST",
      body: JSON.stringify({
        name: input.name,
        timeline: input.timeline,
        description: input.description,
      }),
    });
    if (res.ok) {
      fetchGoals();
    }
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
      <div>
        
      </div>
    </div>
  );
}
