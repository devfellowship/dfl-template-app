import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@devfellowship/components";
import AppLayout from "../components/AppLayout";

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <AppLayout activeUrl="/" onNavigate={(url) => navigate(url)} title="Home">
      <Card>
        <CardHeader>
          <CardTitle>Hello, fellow</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground">
          Start building here. This shell comes from{" "}
          <code className="font-mono">@devfellowship/components</code>.
        </CardContent>
      </Card>
    </AppLayout>
  );
}
