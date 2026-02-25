// Dashboard.tsx (Server Component)
import { Models } from "node-appwrite";

import { getFiles, getTotalSpaceUsed } from "@/lib/actions/file.actions";
import DashboardClient from "../../components/DashboardClient";

const Dashboard = async () => {
  const [files, totalSpace] = await Promise.all([
    getFiles({ types: [], limit: 10 }),
    getTotalSpaceUsed(),
  ]);

  return (
    <DashboardClient
      files={files}
      totalSpace={totalSpace}
    />
  );
};

export default Dashboard;
