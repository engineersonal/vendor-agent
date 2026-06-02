service VendorAgent {

  action getAgentCard()
    returns {
      name : String;
      skills : String;
    };

  action lookupVendor(
    vendorId : String
  ) returns {
    vendorName : String;
    active : Boolean;
    blocked : Boolean;
  };

}