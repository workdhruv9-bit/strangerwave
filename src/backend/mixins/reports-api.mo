import Debug "mo:core/Debug";
import Map "mo:core/Map";
import ReportTypes "../types/reports";
import UserTypes "../types/users";
import ReportLib "../lib/reports";

mixin (
  reports : Map.Map<ReportTypes.ReportId, ReportTypes.Report>,
  reportCounters : { var nextReportId : Nat },
) {
  let _reportsState : ReportLib.State = {
    reports;
    reportState = reportCounters;
  };

  public shared ({ caller }) func submitReport(
    reportedId : UserTypes.UserId,
    reason : Text,
    evidence : Text,
  ) : async Text {
    Debug.todo();
  };

  public shared ({ caller }) func getReports(
    limit : Nat,
    offset : Nat,
  ) : async [ReportTypes.Report] {
    Debug.todo();
  };

  public shared ({ caller }) func resolveReport(
    reportId : Text,
    action : Text,
  ) : async () {
    Debug.todo();
  };
};
