module {
  public type UserId = Principal;
  public type Timestamp = Int;
  public type ContractId = Nat;
  public type TemplateId = Nat;

  public type UserRole = {
    #freelancer;
    #admin;
  };
};
