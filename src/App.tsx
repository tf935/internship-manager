import {useState} from "react"

function App() {
  const[company,setCompany] =useState("");
  const[comapnies,setCompanies]=useState<string[]>([]);
  const addCompany = ( )=>{
    if(company.trim()==="")return;
    setCompanies([...comapnies,company]);
    setCompany("");
  };
  const deleteCompany = (indexToDelete:number)=>{
    setCompanies(
      comapnies.filter((_,index)=>index !== indexToDelete)
    );
  };
  return (
    <div>
      <h1>インターン管理アプリ</h1>

      <input
        type="text"
        placeholder="企業名を入力"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <button onClick={addCompany}>追加</button>
      <ul>
        {comapnies.map((item,index)=>(
          <li key={index}>{item}
          <button onClick={()=>deleteCompany(index)}>
            削除
          </button>
          </li>))}
      </ul>
    </div>
  );
};

export default App;