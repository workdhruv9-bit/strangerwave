import CommonTypes "./common";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;
  public type ReportId = CommonTypes.ReportId;

  public type Report = {
    id : ReportId;
    reporterId : UserId;
    reportedId : UserId;
    reason : Text;
    evidence : Text;
    timestamp : Timestamp;
    status : Text;
  };
};
