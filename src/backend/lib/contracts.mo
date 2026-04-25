import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import ContractTypes "../types/contracts";
import TemplateTypes "../types/templates";
import TemplatesLib "../lib/templates";

module {
  public type State = {
    contracts : Map.Map<Common.ContractId, ContractTypes.Contract>;
    var nextId : Common.ContractId;
  };

  public func initState() : State {
    {
      contracts = Map.empty<Common.ContractId, ContractTypes.Contract>();
      var nextId = 1;
    };
  };

  public func listUserContracts(state : State, owner : Common.UserId) : [ContractTypes.Contract] {
    state.contracts.values().filter(func(c) { c.owner == owner }).toArray();
  };

  public func getContract(state : State, id : Common.ContractId, caller : Common.UserId) : ?ContractTypes.Contract {
    switch (state.contracts.get(id)) {
      case null null;
      case (?c) {
        if (c.owner == caller) ?c else null;
      };
    };
  };

  public func createContract(
    state : State,
    caller : Common.UserId,
    args : ContractTypes.CreateContractArgs,
    template : TemplateTypes.Template,
  ) : ContractTypes.Contract {
    let id = state.nextId;
    state.nextId += 1;
    let now = Time.now();
    let filledContent = TemplatesLib.fillTemplate(template, args.placeholderValues);
    let categoryText = categoryToText(template.category);
    let contract : ContractTypes.Contract = {
      id;
      templateId = args.templateId;
      templateName = template.name;
      templateCategory = categoryText;
      owner = caller;
      clientName = args.clientName;
      placeholderValues = args.placeholderValues;
      filledContent;
      status = #draft;
      signature = null;
      createdAt = now;
      updatedAt = now;
    };
    state.contracts.add(id, contract);
    contract;
  };

  public func signContract(
    state : State,
    caller : Common.UserId,
    args : ContractTypes.SignContractArgs,
  ) : ContractTypes.Contract {
    switch (state.contracts.get(args.contractId)) {
      case null { Runtime.trap("Contract not found") };
      case (?c) {
        if (c.owner != caller) Runtime.trap("Unauthorized: Not the contract owner");
        if (c.status == #signed) Runtime.trap("Contract is already signed");
        let sig : ContractTypes.Signature = {
          signerName = args.signerName;
          signedAt = Time.now();
        };
        let updated : ContractTypes.Contract = {
          c with
          status = #signed;
          signature = ?sig;
          updatedAt = Time.now();
        };
        state.contracts.add(args.contractId, updated);
        updated;
      };
    };
  };

  public func deleteContract(state : State, id : Common.ContractId, caller : Common.UserId) : Bool {
    switch (state.contracts.get(id)) {
      case null false;
      case (?c) {
        if (c.owner != caller) Runtime.trap("Unauthorized: Not the contract owner");
        state.contracts.remove(id);
        true;
      };
    };
  };

  private func categoryToText(category : TemplateTypes.TemplateCategory) : Text {
    switch (category) {
      case (#freelanceAgreement) "Freelance Agreement";
      case (#nda) "NDA";
      case (#serviceAgreement) "Service Agreement";
      case (#statementOfWork) "Statement of Work";
      case (#custom) "Custom";
    };
  };
};
