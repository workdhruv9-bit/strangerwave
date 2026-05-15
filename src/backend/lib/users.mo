import Debug "mo:core/Debug";
import Map "mo:core/Map";
import Queue "mo:core/Queue";
import Time "mo:core/Time";
import Types "../types/users";
import Principal "mo:core/Principal";

module {
  public type State = {
    users : Map.Map<Types.UserId, Types.UserProfile>;
    queue : Queue.Queue<Types.QueueEntry>;
    state : { var totalUsers : Nat; var bansToday : Nat; var chatsToday : Nat };
  };

  public func register(
    state : State,
    caller : Principal,
    displayName : Text,
    interests : [Text],
    country : Text,
  ) : Types.UserProfile {
    Debug.todo();
  };

  public func getProfile(state : State, caller : Principal) : ?Types.UserProfile {
    Debug.todo();
  };

  public func updateProfile(
    state : State,
    caller : Principal,
    displayName : Text,
    interests : [Text],
  ) : Types.UserProfile {
    Debug.todo();
  };

  public func joinQueue(
    state : State,
    caller : Principal,
    interests : [Text],
  ) : Text {
    Debug.todo();
  };

  public func leaveQueue(state : State, caller : Principal) : () {
    Debug.todo();
  };

  public func getStats(state : State) : Types.PlatformStats {
    Debug.todo();
  };

  public func getUsers(
    state : State,
    limit : Nat,
    offset : Nat,
  ) : [Types.UserProfile] {
    Debug.todo();
  };

  public func banUser(
    state : State,
    userId : Principal,
    reason : Text,
  ) : () {
    Debug.todo();
  };

  public func unbanUser(state : State, userId : Principal) : () {
    Debug.todo();
  };

  public func setAdmin(
    state : State,
    userId : Principal,
    isAdmin : Bool,
  ) : () {
    Debug.todo();
  };

  public func isAdmin(state : State, caller : Principal) : Bool {
    Debug.todo();
  };
};
