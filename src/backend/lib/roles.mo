import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Common "../types/common";

module {
  public type State = {
    roles : Map.Map<Common.UserId, Common.UserRole>;
  };

  public func initState() : State {
    {
      roles = Map.empty<Common.UserId, Common.UserRole>();
    };
  };

  public func getUserRole(state : State, caller : Common.UserId) : Common.UserRole {
    switch (state.roles.get(caller)) {
      case (?role) role;
      case null #freelancer; // default role
    };
  };

  public func setUserRole(state : State, caller : Common.UserId, role : Common.UserRole) {
    state.roles.add(caller, role);
  };
};
