import CommonTypes "./common";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;
  public type SessionId = CommonTypes.SessionId;

  public type ChatSession = {
    id : SessionId;
    user1 : UserId;
    user2 : UserId;
    startedAt : Timestamp;
    status : Text;
  };

  public type ChatMessage = {
    id : Text;
    sender : UserId;
    content : Text;
    timestamp : Timestamp;
  };

  public type SignalingMessage = {
    id : Text;
    sessionId : SessionId;
    fromUser : UserId;
    toUser : UserId;
    msgType : Text;
    payload : Text;
    timestamp : Timestamp;
  };
};
