import { useFetchAllTasksReportQuery } from "../state/api/report.api";
import ReportGroupList from "../components/report/ReportgroupList";

function AllTasksReport() {
    const { data, isLoading } = useFetchAllTasksReportQuery();

    return (
        <ReportGroupList
            title="All Tasks Report"
            description="View your attempted All Tasks and answers"
            groups={data?.data || []}
            loading={isLoading}
            reportType="all-tasks"
        />
    );
}

export default AllTasksReport;