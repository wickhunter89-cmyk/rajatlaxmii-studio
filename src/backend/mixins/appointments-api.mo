import AppLib "../lib/appointments";
import Types "../types/appointments";

mixin (state : AppLib.State) {
  public func submitAppointment(
    name : Text,
    phone : Text,
    service : Text,
    date : Text,
    time : Text
  ) : async Types.SubmitResult {
    AppLib.submit(state, name, phone, service, date, time);
  };

  public query func getAppointments() : async [Types.Appointment] {
    AppLib.getAll(state);
  };

  public query func getAppointmentById(id : Nat) : async ?Types.Appointment {
    AppLib.getById(state, id);
  };

  public func updateAppointmentStatus(id : Nat, status : Text) : async Types.UpdateResult {
    AppLib.updateStatus(state, id, status);
  };
};
