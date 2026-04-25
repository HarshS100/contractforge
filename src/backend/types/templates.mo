import Common "common";

module {
  public type TemplateCategory = {
    #freelanceAgreement;
    #nda;
    #serviceAgreement;
    #statementOfWork;
    #custom;
  };

  public type Template = {
    id : Common.TemplateId;
    name : Text;
    body : Text;
    placeholders : [Text];
    category : TemplateCategory;
    isPreBuilt : Bool;
    version : Nat;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
    createdBy : Common.UserId;
  };

  public type CreateTemplateArgs = {
    name : Text;
    body : Text;
    placeholders : [Text];
    category : TemplateCategory;
  };

  public type UpdateTemplateArgs = {
    id : Common.TemplateId;
    name : Text;
    body : Text;
    placeholders : [Text];
    category : TemplateCategory;
  };
};
