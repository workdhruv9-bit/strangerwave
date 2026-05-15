import Debug "mo:core/Debug";
import Map "mo:core/Map";
import ReportTypes "../types/reports";
import Principal "mo:core/Principal";

module {
  public type State = {
    reports : Map.Map<ReportTypes.ReportId, ReportTypes.Report>;
    reportState : { var nextReportId : Nat };
  };

  public func submitReport(
    state : State,
    caller : Principal,
    reportedId : Principal,
    reason : Text,
    evidence : Text,
  ) : ReportTypes.ReportId {
    Debug.todo();
  };

  public func getReports(
    state : State,
    limit : Nat,
    offset : Nat,
  ) : [ReportTypes.Report] {
    Debug.todo();
  };

  public func resolveReport(
    state : State,
    reportId : ReportTypes.ReportId,
    action : Text,
  ) : () {
    Debug.todo();
  };

  public func getPendingCount(state : State) : Nat {
    Debug.todo();
  };
};
