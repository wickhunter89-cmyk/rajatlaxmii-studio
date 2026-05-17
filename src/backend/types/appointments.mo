module {
  public type Appointment = {
    id : Nat;
    name : Text;
    phone : Text;
    service : Text;
    date : Text;
    time : Text;
    createdAt : Int;
    status : Text;
  };

  public type SubmitResult = {
    #ok : Nat;
    #err : Text;
  };

  public type UpdateResult = {
    #ok;
    #err : Text;
  };
};
