import "./App.css";
import { useEffect, useState } from "react";
import MyCalendar from "./components/Calendar";
import type { Company } from "./types";
import CompanyForm from "./components/CompanyForm";
import CompanyList from "./components/CompanyList"; // 追加

function App() {
  const [companies, setCompanies] = useState<Company[]>(() => {
    const saved = localStorage.getItem("companies");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("companies", JSON.stringify(companies));
  }, [companies]);

  const handleAddCompany = (name: string, deadline: string, mypageurl: string) => {
    if (name.trim() === "") return;
    setCompanies([
      ...companies,
      {
        id: crypto.randomUUID(),
        name,
        status: "未応募",
        deadline,
        mypageurl,
      },
    ]);
  };

  const deleteCompany = (idToDelete: string) => {
    setCompanies(companies.filter((company) => company.id !== idToDelete));
  };

  const updateStatus = (idToUpdate: string, newStatus: string) => {
    setCompanies(
      companies.map((company) =>
        company.id === idToUpdate ? { ...company, status: newStatus } : company
      )
    );
  };

  const updateDeadline = (idToUpdate: string, newDeadline: string) => {
    setCompanies(
      companies.map((company) =>
        company.id === idToUpdate ? { ...company, deadline: newDeadline } : company
      )
    );
  };

  return (
    <>
      <h2 className="title">インターン管理アプリ</h2>
      <div className="app-container">
        <main className="main-content">
          <CompanyForm onAdd={handleAddCompany} />
          
          <CompanyList
            companies={companies}
            onDelete={deleteCompany}
            onUpdateStatus={updateStatus}
            onUpdateDeadline={updateDeadline}
          />
        </main>
        <aside className="calendar-sidebar">
          <MyCalendar companies={companies}/>
        </aside>
      </div>
    </>
  );
}

export default App;