import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/appointments";

module {
  public type State = {
    appointments : List.List<Types.Appointment>;
    var nextId : Nat;
  };

  public func newState() : State {
    {
      appointments = List.empty<Types.Appointment>();
      var nextId = 1;
    };
  };

  func isValidStatus(status : Text) : Bool {
    status == "pending" or status == "confirmed" or status == "cancelled"
  };

  public func submit(
    state : State,
    name : Text,
    phone : Text,
    service : Text,
    date : Text,
    time : Text
  ) : Types.SubmitResult {
    if (name.size() == 0) return #err("Name cannot be empty");
    if (phone.size() == 0) return #err("Phone cannot be empty");
    if (service.size() == 0) return #err("Service cannot be empty");
    if (date.size() == 0) return #err("Date cannot be empty");
    if (time.size() == 0) return #err("Time cannot be empty");

    let id = state.nextId;
    let appointment : Types.Appointment = {
      id;
      name;
      phone;
      service;
      date;
      time;
      createdAt = Time.now();
      status = "pending";
    };
    state.appointments.add(appointment);
    state.nextId += 1;
    #ok(id);
  };

  public func getAll(state : State) : [Types.Appointment] {
    state.appointments.toArray();
  };

  public func getById(state : State, id : Nat) : ?Types.Appointment {
    state.appointments.find(func(a) { a.id == id });
  };

  public func updateStatus(state : State, id : Nat, status : Text) : Types.UpdateResult {
    if (not isValidStatus(status)) {
      return #err("Invalid status. Must be: pending, confirmed, or cancelled");
    };
    switch (state.appointments.findIndex(func(a) { a.id == id })) {
      case null { #err("Appointment not found") };
      case (?idx) {
        let current = state.appointments.at(idx);
        state.appointments.put(idx, { current with status });
        #ok;
      };
    };
  };
};
