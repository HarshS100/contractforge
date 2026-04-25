import Common "common";

module {
  public type ContractStatus = {
    #draft;
    #signed;
  };

  public type PlaceholderValue = {
    placeholder : Text;
    value : Text;
  };

  public type Signature = {
    signerName : Text;
    signedAt : Common.Timestamp;
  };

  public type Contract = {
    id : Common.ContractId;
    templateId : Common.TemplateId;
    templateName : Text;
    templateCategory : Text;
    owner : Common.UserId;
    clientName : Text;
    placeholderValues : [PlaceholderValue];
    filledContent : Text;
    status : ContractStatus;
    signature : ?Signature;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type CreateContractArgs = {
    templateId : Common.TemplateId;
    clientName : Text;
    placeholderValues : [PlaceholderValue];
  };

  public type SignContractArgs = {
    contractId : Common.ContractId;
    signerName : Text;
  };
};
