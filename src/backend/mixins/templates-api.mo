import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import Types "../types/templates";
import TemplatesLib "../lib/templates";

mixin (
  accessControlState : AccessControl.AccessControlState,
  templateState : TemplatesLib.State,
) {
  public query func listTemplates() : async [Types.Template] {
    TemplatesLib.listTemplates(templateState);
  };

  public query func getTemplate(id : Common.TemplateId) : async ?Types.Template {
    TemplatesLib.getTemplate(templateState, id);
  };

  public shared ({ caller }) func createTemplate(args : Types.CreateTemplateArgs) : async Types.Template {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to create templates");
    };
    TemplatesLib.createTemplate(templateState, caller, args);
  };

  public shared ({ caller }) func updateTemplate(args : Types.UpdateTemplateArgs) : async Types.Template {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    switch (TemplatesLib.getTemplate(templateState, args.id)) {
      case null { Runtime.trap("Template not found") };
      case (?t) {
        // Admins can update any template; owners can update their own non-pre-built templates
        let isAdmin = AccessControl.isAdmin(accessControlState, caller);
        let isOwner = t.createdBy == caller;
        if (not isAdmin and (t.isPreBuilt or not isOwner)) {
          Runtime.trap("Unauthorized: Cannot update this template");
        };
        TemplatesLib.updateTemplate(templateState, caller, args);
      };
    };
  };

  public shared ({ caller }) func deleteTemplate(id : Common.TemplateId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    switch (TemplatesLib.getTemplate(templateState, id)) {
      case null { false };
      case (?t) {
        let isAdmin = AccessControl.isAdmin(accessControlState, caller);
        let isOwner = t.createdBy == caller;
        if (not isAdmin and (t.isPreBuilt or not isOwner)) {
          Runtime.trap("Unauthorized: Cannot delete this template");
        };
        TemplatesLib.deleteTemplate(templateState, id);
      };
    };
  };

  public query func extractPlaceholders(body : Text) : async [Text] {
    TemplatesLib.extractPlaceholders(body);
  };
};
