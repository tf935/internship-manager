import { type Company } from "../types";

type Props = {
  company: Company;
  onDelete: (id: string) => void;
  onUpdateStatus: (id: string, status: string) => void;
  onUpdateDeadline: (id: string, deadline: string) => void;
};

export default function CompanyCard({ company, onDelete, onUpdateStatus, onUpdateDeadline }: Props) {
  return (
    <div className="company-card">
      <h3 className="company-name">{company.name}</h3>
      <div className="company-info">
        <div className="info-row">
          <span>選考状況:</span>
          <select
            value={company.status}
            onChange={(e) => onUpdateStatus(company.id, e.target.value)}
          >
            <option value="未応募">未応募</option>
            <option value="ES書きかけ">ES書きかけ</option>
            <option value="ES提出/適性検査未受検">ES提出/適性検査未受検</option>
            <option value="ES提出/適性検査受験済">ES提出/適性検査受検済</option>
            <option value="面接予定">面接予定</option>
            <option value="合格">合格</option>
            <option value="不合格">不合格</option>
          </select>
        </div>
        <div className="info-row">
          <span>締切日:</span>
          <input
            type="date"
            value={company.deadline}
            onChange={(e) => onUpdateDeadline(company.id, e.target.value)}
          />
        </div>
      </div>
      <div className="company-footer">
        <a href={company.mypageurl} target="_blank" rel="noopener noreferrer">Mypage</a>
        <button className="delete" onClick={() => onDelete(company.id)}>削除</button>
      </div>
    </div>
  );
}