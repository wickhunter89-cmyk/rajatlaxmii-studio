import AppLib "lib/appointments";
import AppMixin "mixins/appointments-api";

actor {
  let state = AppLib.newState();
  include AppMixin(state);
};

