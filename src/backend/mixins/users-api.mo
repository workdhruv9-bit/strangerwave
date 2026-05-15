import Debug "mo:core/Debug";
import Map "mo:core/Map";
import Queue "mo:core/Queue";
import UserTypes "../types/users";
import UserLib "../lib/users";

mixin (
  users : Map.Map<UserTypes.UserId, UserTypes.UserProfile>,
  queue : Queue.Queue<UserTypes.QueueEntry>,
  counters : { var totalUsers : Nat; var bansToday : Nat; var chatsToday : Nat },
) {
  let _usersState : UserLib.State = {
    users;
    queue;
    state = counters;
  };

  public shared ({ caller }) func registerUser(
    displayName : Text,
    interests : [Text],
    country : Text,
  ) : async UserTypes.UserProfile {
    Debug.todo();
  };

  public shared query ({ caller }) func getMyProfile() : async ?UserTypes.UserProfile {
    Debug.todo();
  };

  public shared ({ caller }) func updateProfile(
    displayName : Text,
    interests : [Text],
  ) : async UserTypes.UserProfile {
    Debug.todo();
  };

  public shared ({ caller }) func leaveQueue() : async () {
    Debug.todo();
  };

  public shared query func getStats() : async UserTypes.PlatformStats {
    Debug.todo();
  };

  public shared ({ caller }) func getUsers(
    limit : Nat,
    offset : Nat,
  ) : async [UserTypes.UserProfile] {
    Debug.todo();
  };

  public shared ({ caller }) func banUser(
    userId : UserTypes.UserId,
    reason : Text,
  ) : async () {
    Debug.todo();
  };

  public shared ({ caller }) func unbanUser(userId : UserTypes.UserId) : async () {
    Debug.todo();
  };

  public shared ({ caller }) func setAdmin(
    userId : UserTypes.UserId,
    isAdmin : Bool,
  ) : async () {
    Debug.todo();
  };
};
