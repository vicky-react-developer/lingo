import { useFetchFunctionalTasksReportQuery } from "../state/api/report.api";
import ReportGroupList from "../components/report/ReportgroupList";

function FunctionalTasksReport() {
    const { data, isLoading } = useFetchFunctionalTasksReportQuery();

    return (
        <ReportGroupList
            title="Functional Tasks Report"
            description="View your attempted Functional Tasks and answers"
            groups={data?.data || []}
            loading={isLoading}
            reportType="functional-tasks"
        />
    );
}

export default FunctionalTasksReport;