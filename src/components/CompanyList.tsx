import { type Company } from "../types";
import CompanyCard from "./CompanyCard";

type Props = {
  companies: Company[];
  onDelete: (id: string) => void;
  onUpdateStatus: (id: string, status: string) => void;
  onUpdateDeadline: (id: string, deadline: string) => void;
};

export default function CompanyList({
  companies,
  onDelete,
  onUpdateStatus,
  onUpdateDeadline,
}: Props) {
  return (
    <div className="company-list">
      {companies.map((item) => (
        <CompanyCard
          key={item.id}
          company={item}
          onDelete={onDelete}
          onUpdateStatus={onUpdateStatus}
          onUpdateDeadline={onUpdateDeadline}
        />
      ))}
    </div>
  );
}