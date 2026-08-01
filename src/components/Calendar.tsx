import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { type Company } from "../types";

type Props = {
  companies: Company[];
};

function MyCalendar({ companies }: Props) {
  const getCompaniesByDate = (date: Date) => {
  const formatted = date.toLocaleDateString("sv-SE");

  return companies.filter(
      (company) => company.deadline === formatted
    );
  };

  return (
  <Calendar
    tileContent={({ date, view }) => {
      if (view !== "month") return null;

      const events = getCompaniesByDate(date);

      if (events.length === 0) return null;

      return (
        <div
          className="calendar-event"
          title={events.map((company) => company.name).join("\n")}
        >
          ●
        </div>
      );
    }}
  />
);
}

export default MyCalendar;