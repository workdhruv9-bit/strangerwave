import Map "mo:core/Map";
import List "mo:core/List";
import Queue "mo:core/Queue";
import UserTypes "types/users";
import SessionTypes "types/sessions";
import ReportTypes "types/reports";
import UsersApi "mixins/users-api";
import SessionsApi "mixins/sessions-api";
import ReportsApi "mixins/reports-api";

actor Main {
  // --- Users state ---
  let users = Map.empty<UserTypes.UserId, UserTypes.UserProfile>();
  let queue = Queue.empty<UserTypes.QueueEntry>();
  let counters = { var totalUsers : Nat = 0; var bansToday : Nat = 0; var chatsToday : Nat = 0 };

  // --- Sessions state ---
  let sessions = Map.empty<SessionTypes.SessionId, SessionTypes.ChatSession>();
  let signals = Map.empty<SessionTypes.SessionId, List.List<SessionTypes.SignalingMessage>>();
  let messages = Map.empty<SessionTypes.SessionId, List.List<SessionTypes.ChatMessage>>();
  let userSession = Map.empty<UserTypes.UserId, SessionTypes.SessionId>();
  let sessionCounters = { var nextSignalId : Nat = 0; var nextMsgId : Nat = 0 };

  // --- Reports state ---
  let reports = Map.empty<ReportTypes.ReportId, ReportTypes.Report>();
  let reportCounters = { var nextReportId : Nat = 0 };

  // --- Mixin composition ---
  include UsersApi(users, queue, counters);
  include SessionsApi(sessions, signals, messages, userSession, queue, sessionCounters);
  include ReportsApi(reports, reportCounters);
};

