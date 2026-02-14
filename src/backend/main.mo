import Array "mo:core/Array";
import Map "mo:core/Map";
import Nat "mo:core/Nat";

actor {
  type Inquiry = {
    name : Text;
    email : Text;
    message : Text;
  };

  var nextId = 0;

  let inquiries = Map.empty<Nat, Inquiry>();

  public shared ({ caller }) func submitInquiry(name : Text, email : Text, message : Text) : async () {
    let inquiry : Inquiry = {
      name;
      email;
      message;
    };
    inquiries.add(nextId, inquiry);
    nextId += 1;
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.values().toArray();
  };

  public query ({ caller }) func getInquiryById(id : Nat) : async ?Inquiry {
    inquiries.get(id);
  };
};
