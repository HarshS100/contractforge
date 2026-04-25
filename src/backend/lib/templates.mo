import Map "mo:core/Map";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import Types "../types/templates";

module {
  public type State = {
    templates : Map.Map<Common.TemplateId, Types.Template>;
    var nextId : Common.TemplateId;
  };

  public func initState() : State {
    let state : State = {
      templates = Map.empty<Common.TemplateId, Types.Template>();
      var nextId = 1;
    };
    seedPreBuiltTemplates(state);
    state;
  };

  public func listTemplates(state : State) : [Types.Template] {
    state.templates.values().toArray();
  };

  public func getTemplate(state : State, id : Common.TemplateId) : ?Types.Template {
    state.templates.get(id);
  };

  public func createTemplate(
    state : State,
    caller : Common.UserId,
    args : Types.CreateTemplateArgs,
  ) : Types.Template {
    let id = state.nextId;
    state.nextId += 1;
    let now = Time.now();
    let extracted = extractPlaceholders(args.body);
    let placeholders = if (args.placeholders.size() > 0) args.placeholders else extracted;
    let template : Types.Template = {
      id;
      name = args.name;
      body = args.body;
      placeholders;
      category = args.category;
      isPreBuilt = false;
      version = 1;
      createdAt = now;
      updatedAt = now;
      createdBy = caller;
    };
    state.templates.add(id, template);
    template;
  };

  public func updateTemplate(
    state : State,
    _caller : Common.UserId,
    args : Types.UpdateTemplateArgs,
  ) : Types.Template {
    switch (state.templates.get(args.id)) {
      case null { Runtime.trap("Template not found") };
      case (?existing) {
        let extracted = extractPlaceholders(args.body);
        let placeholders = if (args.placeholders.size() > 0) args.placeholders else extracted;
        let updated : Types.Template = {
          existing with
          name = args.name;
          body = args.body;
          placeholders;
          category = args.category;
          version = existing.version + 1;
          updatedAt = Time.now();
        };
        state.templates.add(args.id, updated);
        updated;
      };
    };
  };

  public func deleteTemplate(state : State, id : Common.TemplateId) : Bool {
    switch (state.templates.get(id)) {
      case null false;
      case (?_) {
        state.templates.remove(id);
        true;
      };
    };
  };

  // Fill template body by substituting {{PLACEHOLDER}} tokens with values
  public func fillTemplate(template : Types.Template, values : [{ placeholder : Text; value : Text }]) : Text {
    var result = template.body;
    for (pv in values.vals()) {
      let token = "{{" # pv.placeholder # "}}";
      result := result.replace(#text token, pv.value);
    };
    result;
  };

  // Extract {{PLACEHOLDER}} tokens from a template body
  public func extractPlaceholders(body : Text) : [Text] {
    let parts = body.split(#text "{{").toArray();
    var found : [Text] = [];
    var i = 1;
    while (i < parts.size()) {
      let part = parts[i];
      let inner = part.split(#text "}}").toArray();
      if (inner.size() >= 2) {
        let placeholder = inner[0];
        if (placeholder.size() > 0) {
          var alreadyIn = false;
          for (existing in found.vals()) {
            if (existing == placeholder) alreadyIn := true;
          };
          if (not alreadyIn) {
            found := found.concat([placeholder]);
          };
        };
      };
      i += 1;
    };
    found;
  };

  public func seedPreBuiltTemplates(state : State) {
    let now = Time.now();
    let anonPrincipal = Principal.anonymous();

    let seeds : [(Text, Types.TemplateCategory, Text)] = [
      (
        "Freelance Agreement",
        #freelanceAgreement,
        "FREELANCE AGREEMENT\n\nThis Freelance Agreement (\"Agreement\") is entered into as of {{START_DATE}} by and between:\n\n{{CLIENT_NAME}} (\"Client\")\nand\n{{FREELANCER_NAME}} (\"Freelancer\").\n\n1. SERVICES\nFreelancer agrees to provide the following services: {{PROJECT_DESCRIPTION}}.\n\n2. PAYMENT\nClient agrees to pay Freelancer {{RATE}} for the services described above. Payment is due within {{PAYMENT_TERMS}} days of invoice.\n\n3. TIMELINE\nThe project shall commence on {{START_DATE}} and be completed by {{END_DATE}}.\n\n4. INTELLECTUAL PROPERTY\nUpon full payment, all work product produced under this Agreement shall be owned by Client.\n\n5. CONFIDENTIALITY\nFreelancer agrees to keep confidential all proprietary information shared by Client.\n\nSigned by Client: {{CLIENT_SIGNATURE}}\nSigned by Freelancer: {{FREELANCER_SIGNATURE}}\nDate: {{SIGNATURE_DATE}}",
      ),
      (
        "Non-Disclosure Agreement",
        #nda,
        "NON-DISCLOSURE AGREEMENT\n\nThis Non-Disclosure Agreement (\"Agreement\") is entered into as of {{EFFECTIVE_DATE}} by and between:\n\n{{DISCLOSING_PARTY}} (\"Disclosing Party\")\nand\n{{RECEIVING_PARTY}} (\"Receiving Party\").\n\n1. DEFINITION OF CONFIDENTIAL INFORMATION\n\"Confidential Information\" means any non-public information disclosed by Disclosing Party relating to {{SUBJECT_MATTER}}.\n\n2. OBLIGATIONS\nReceiving Party agrees to: (a) keep all Confidential Information strictly confidential; (b) not disclose Confidential Information to third parties without prior written consent; (c) use Confidential Information solely for {{PURPOSE}}.\n\n3. TERM\nThis Agreement shall remain in effect for {{DURATION}} from the Effective Date.\n\n4. EXCEPTIONS\nConfidential Information does not include information that is or becomes publicly known through no breach of this Agreement.\n\n5. GOVERNING LAW\nThis Agreement shall be governed by the laws of {{JURISDICTION}}.\n\nSigned: {{DISCLOSING_PARTY_SIGNATURE}}\nSigned: {{RECEIVING_PARTY_SIGNATURE}}\nDate: {{SIGNATURE_DATE}}",
      ),
      (
        "Service Agreement",
        #serviceAgreement,
        "SERVICE AGREEMENT\n\nThis Service Agreement (\"Agreement\") is made as of {{AGREEMENT_DATE}} between:\n\n{{SERVICE_PROVIDER}} (\"Provider\")\nand\n{{CLIENT_NAME}} (\"Client\").\n\n1. SCOPE OF SERVICES\nProvider shall deliver the following services: {{SERVICES_DESCRIPTION}}.\n\n2. FEES AND PAYMENT\nClient shall pay Provider {{FEE_AMOUNT}} on a {{BILLING_CYCLE}} basis. Late payments will incur a {{LATE_FEE}} penalty.\n\n3. TERM AND TERMINATION\nThis Agreement begins on {{START_DATE}} and continues until {{END_DATE}}, unless terminated earlier by either party with {{NOTICE_PERIOD}} written notice.\n\n4. WARRANTIES\nProvider warrants that all services will be performed in a professional manner consistent with industry standards.\n\n5. LIMITATION OF LIABILITY\nProvider's liability under this Agreement shall not exceed the total fees paid in the {{LIABILITY_PERIOD}} prior to the claim.\n\n6. DISPUTE RESOLUTION\nAny disputes shall be resolved through {{DISPUTE_RESOLUTION}} in {{JURISDICTION}}.\n\nProvider: {{PROVIDER_SIGNATURE}}\nClient: {{CLIENT_SIGNATURE}}\nDate: {{SIGNATURE_DATE}}",
      ),
      (
        "Statement of Work",
        #statementOfWork,
        "STATEMENT OF WORK\n\nProject: {{PROJECT_NAME}}\nDate: {{SOW_DATE}}\n\nClient: {{CLIENT_NAME}}\nVendor: {{VENDOR_NAME}}\n\n1. PROJECT OVERVIEW\n{{PROJECT_OVERVIEW}}\n\n2. OBJECTIVES\n{{PROJECT_OBJECTIVES}}\n\n3. DELIVERABLES\nThe following deliverables will be provided:\n{{DELIVERABLES_LIST}}\n\n4. TIMELINE AND MILESTONES\nProject Start: {{START_DATE}}\nProject End: {{END_DATE}}\nKey Milestones: {{MILESTONES}}\n\n5. ACCEPTANCE CRITERIA\n{{ACCEPTANCE_CRITERIA}}\n\n6. PROJECT BUDGET\nTotal Budget: {{TOTAL_BUDGET}}\nPayment Schedule: {{PAYMENT_SCHEDULE}}\n\n7. ASSUMPTIONS AND CONSTRAINTS\n{{ASSUMPTIONS}}\n\n8. CHANGE MANAGEMENT\nAny changes to this SOW must be documented in a written change order approved by both parties.\n\nApproved by Client: {{CLIENT_APPROVAL}}\nApproved by Vendor: {{VENDOR_APPROVAL}}\nDate: {{APPROVAL_DATE}}",
      ),
    ];

    for ((name, category, body) in seeds.vals()) {
      let id = state.nextId;
      state.nextId += 1;
      let placeholders = extractPlaceholders(body);
      let template : Types.Template = {
        id;
        name;
        body;
        placeholders;
        category;
        isPreBuilt = true;
        version = 1;
        createdAt = now;
        updatedAt = now;
        createdBy = anonPrincipal;
      };
      state.templates.add(id, template);
    };
  };
};
