import { useState } from "react";

type Props = {
  onAdd: (company: string, deadline: string, mypageurl: string) => void;
};

export default function CompanyForm({ onAdd }: Props) {
  const [company, setCompany] = useState("");
  const [deadline, setDeadline] = useState("");
  const [mypageurl, setMypageurl] = useState("");

  const handleAdd = () => {
    onAdd(company, deadline, mypageurl);
    setCompany("");
    setDeadline("");
    setMypageurl("");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="企業名を入力"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />
      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />
      <input
        type="text"
        placeholder="マイページURL"
        value={mypageurl}
        onChange={(e) => setMypageurl(e.target.value)}
      />
      <button onClick={handleAdd}>追加</button>
    </div>
  );
}