type Participant = {
  id: number;
  firstName: string;
  lastName: string;
  participation: number;
};

export default async function Home() {
  let participants: Participant[] = [];

  try {
    const res = await fetch(`http://localhost:3000/api/participants`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch participants");
    }

    participants = await res.json();
  } catch (err) {
    console.error("Error fetching participants:", err);
  }
  console.log(participants, "participants");
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold mb-4">Participants</h1>
      <ul>
        {participants.length > 0 ? (
          participants.map((p) => (
            <li key={p.id} className="mb-2">
              {p.firstName} {p.lastName} — Participation: {p.participation}
            </li>
          ))
        ) : (
          <li>No participants found.</li>
        )}
      </ul>
    </main>
  );
}
