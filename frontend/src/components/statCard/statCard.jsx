import "./statCard.scss";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function StatCard({ title, value, icon, description, tone = "default" }) {
  const toneClass =
    tone === "positive" ? "is_positive" : tone === "negative" ? "is_negative" : "";

  return (
    <Card className="stat_card">
      <CardHeader className="pb-2">
        <div className="above_area">
          <span>{title}</span>
          <i className={`bi ${icon}`}></i>
        </div>
      </CardHeader>
      <CardContent>
        <div className="value_area">
          <strong className={toneClass}>{value}</strong>
          {description && <p>{description}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
