import AccessControl "authorization/access-control";
import AuthMixin "authorization/MixinAuthorization";
import BlobMixin "blob-storage/Mixin";

actor {
  let accessControlState : AccessControl.AccessControlState = AccessControl.initState();

  include AuthMixin(accessControlState);
  include BlobMixin();
};
