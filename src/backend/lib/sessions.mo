import Debug "mo:core/Debug";
import Map "mo:core/Map";
import List "mo:core/List";
import Queue "mo:core/Queue";
import SessionTypes "../types/sessions";
import UserTypes "../types/users";
import Principal "mo:core/Principal";

module {
  public type State = {
    sessions : Map.Map<SessionTypes.SessionId, SessionTypes.ChatSession>;
    signals : Map.Map<SessionTypes.SessionId, List.List<SessionTypes.SignalingMessage>>;
    messages : Map.Map<SessionTypes.SessionId, List.List<SessionTypes.ChatMessage>>;
    userSession : Map.Map<UserTypes.UserId, SessionTypes.SessionId>;
    queue : Queue.Queue<UserTypes.QueueEntry>;
    sessionState : { var nextSignalId : Nat; var nextMsgId : Nat };
  };

  public func getMyMatch(
    state : State,
    caller : Principal,
  ) : ?SessionTypes.ChatSession {
    Debug.todo();
  };

  public func matchUsersFromQueue(
    state : State,
  ) : () {
    Debug.todo();
  };

  public func sendSignal(
    state : State,
    caller : Principal,
    sessionId : SessionTypes.SessionId,
    toUser : Principal,
    msgType : Text,
    payload : Text,
  ) : () {
    Debug.todo();
  };

  public func getSignals(
    state : State,
    caller : Principal,
    sessionId : SessionTypes.SessionId,
    afterTimestamp : Int,
  ) : [SessionTypes.SignalingMessage] {
    Debug.todo();
  };

  public func endSession(
    state : State,
    caller : Principal,
    sessionId : SessionTypes.SessionId,
  ) : () {
    Debug.todo();
  };

  public func sendMessage(
    state : State,
    caller : Principal,
    sessionId : SessionTypes.SessionId,
    content : Text,
  ) : () {
    Debug.todo();
  };

  public func getMessages(
    state : State,
    caller : Principal,
    sessionId : SessionTypes.SessionId,
    afterTimestamp : Int,
  ) : [SessionTypes.ChatMessage] {
    Debug.todo();
  };

  public func getActiveSessions(
    state : State,
  ) : [SessionTypes.ChatSession] {
    Debug.todo();
  };
};
