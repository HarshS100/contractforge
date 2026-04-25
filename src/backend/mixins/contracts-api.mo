import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import ContractTypes "../types/contracts";
import ContractsLib "../lib/contracts";
import TemplatesLib "../lib/templates";

mixin (
  accessControlState : AccessControl.AccessControlState,
  contractState : ContractsLib.State,
  templateState : TemplatesLib.State,
) {
  public query ({ caller }) func listMyContracts() : async [ContractTypes.Contract] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    ContractsLib.listUserContracts(contractState, caller);
  };

  public query ({ caller }) func getContract(id : Common.ContractId) : async ?ContractTypes.Contract {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    ContractsLib.getContract(contractState, id, caller);
  };

  public shared ({ caller }) func createContract(args : ContractTypes.CreateContractArgs) : async ContractTypes.Contract {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    switch (TemplatesLib.getTemplate(templateState, args.templateId)) {
      case null { Runtime.trap("Template not found") };
      case (?template) {
        ContractsLib.createContract(contractState, caller, args, template);
      };
    };
  };

  public shared ({ caller }) func signContract(args : ContractTypes.SignContractArgs) : async ContractTypes.Contract {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    ContractsLib.signContract(contractState, caller, args);
  };

  public shared ({ caller }) func deleteContract(id : Common.ContractId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    ContractsLib.deleteContract(contractState, id, caller);
  };
};
