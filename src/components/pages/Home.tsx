import { useState } from "react";
import { Button, Input } from "@/components/ui";

export const Home = () => {
  const [name, setName] = useState("");

  return (
    <div className="home-page" style={{ padding: 24, maxWidth: 520 }}>
      <h1>Home</h1>

      <div style={{ marginBottom: 24 }}>
        <Input
          label="Name"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <Button variant="primary" onClick={() => console.log("Saved", name)}>
        Save
      </Button>
    </div>
  );
};
