import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import TemplatesLib "lib/templates";
import ContractsLib "lib/contracts";
import RolesLib "lib/roles";
import TemplatesApi "mixins/templates-api";
import ContractsApi "mixins/contracts-api";
import RolesApi "mixins/roles-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let templateState = TemplatesLib.initState();
  let contractState = ContractsLib.initState();
  let roleState = RolesLib.initState();

  include TemplatesApi(accessControlState, templateState);
  include ContractsApi(accessControlState, contractState, templateState);
  include RolesApi(accessControlState, roleState);
};
