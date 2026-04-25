import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import RolesLib "../lib/roles";

mixin (
  accessControlState : AccessControl.AccessControlState,
  roleState : RolesLib.State,
) {
  public query ({ caller }) func getUserRole() : async Common.UserRole {
    RolesLib.getUserRole(roleState, caller);
  };

  public shared ({ caller }) func setUserRole(role : Common.UserRole) : async () {
    RolesLib.setUserRole(roleState, caller, role);
  };
};
