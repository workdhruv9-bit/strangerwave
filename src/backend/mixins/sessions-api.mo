import Debug "mo:core/Debug";
import Map "mo:core/Map";
import List "mo:core/List";
import Queue "mo:core/Queue";
import SessionTypes "../types/sessions";
import UserTypes "../types/users";
import SessionLib "../lib/sessions";

mixin (
  sessions : Map.Map<SessionTypes.SessionId, SessionTypes.ChatSession>,
  signals : Map.Map<SessionTypes.SessionId, List.List<SessionTypes.SignalingMessage>>,
  messages : Map.Map<SessionTypes.SessionId, List.List<SessionTypes.ChatMessage>>,
  userSession : Map.Map<UserTypes.UserId, SessionTypes.SessionId>,
  queue : Queue.Queue<UserTypes.QueueEntry>,
  sessionCounters : { var nextSignalId : Nat; var nextMsgId : Nat },
) {
  let _sessionsState : SessionLib.State = {
    sessions;
    signals;
    messages;
    userSession;
    queue;
    sessionState = sessionCounters;
  };

  public shared ({ caller }) func joinQueue(interests : [Text]) : async Text {
    Debug.todo();
  };

  public shared query ({ caller }) func getMyMatch() : async ?SessionTypes.ChatSession {
    Debug.todo();
  };

  public shared ({ caller }) func sendSignal(
    sessionId : Text,
    toUser : UserTypes.UserId,
    msgType : Text,
    payload : Text,
  ) : async () {
    Debug.todo();
  };

  public shared query ({ caller }) func getSignals(
    sessionId : Text,
    afterTimestamp : Int,
  ) : async [SessionTypes.SignalingMessage] {
    Debug.todo();
  };

  public shared ({ caller }) func endSession(sessionId : Text) : async () {
    Debug.todo();
  };

  public shared ({ caller }) func sendMessage(
    sessionId : Text,
    content : Text,
  ) : async () {
    Debug.todo();
  };

  public shared query ({ caller }) func getMessages(
    sessionId : Text,
    afterTimestamp : Int,
  ) : async [SessionTypes.ChatMessage] {
    Debug.todo();
  };

  public shared ({ caller }) func getActiveSessions() : async [SessionTypes.ChatSession] {
    Debug.todo();
  };
};
