import CommonTypes "./common";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;

  public type UserProfile = {
    id : UserId;
    displayName : Text;
    interests : [Text];
    isPremium : Bool;
    isBanned : Bool;
    isAdmin : Bool;
    country : Text;
    createdAt : Timestamp;
  };

  public type QueueEntry = {
    userId : UserId;
    interests : [Text];
    timestamp : Timestamp;
  };

  public type PlatformStats = {
    totalUsers : Nat;
    activeUsers : Nat;
    pendingReports : Nat;
    chatsToday : Nat;
    bansToday : Nat;
  };
};
