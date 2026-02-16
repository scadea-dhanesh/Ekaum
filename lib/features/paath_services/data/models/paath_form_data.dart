class FamilyMember {
  final String name;
  final DateTime? dateOfBirth;
  final String? timeOfBirth;
  final String? placeOfBirth;
  final String? relationship;

  FamilyMember({
    required this.name,
    this.dateOfBirth,
    this.timeOfBirth,
    this.placeOfBirth,
    this.relationship,
  });

  Map<String, dynamic> toJson() => {
        'name': name,
        'date_of_birth': dateOfBirth?.toIso8601String(),
        'time_of_birth': timeOfBirth,
        'place_of_birth': placeOfBirth,
        'relationship': relationship,
      };
}

class PaathFormData {
  final String serviceId;
  final String serviceName;
  final double totalAmount;
  final int installments;
  final double installmentAmount;
  final String name;
  final DateTime dateOfBirth;
  final String timeOfBirth;
  final String placeOfBirth;
  final String fathersOrHusbandsName;
  final String gotra;
  final String caste;
  final List<FamilyMember>? familyMembers;

  PaathFormData({
    required this.serviceId,
    required this.serviceName,
    required this.totalAmount,
    required this.installments,
    required this.installmentAmount,
    required this.name,
    required this.dateOfBirth,
    required this.timeOfBirth,
    required this.placeOfBirth,
    required this.fathersOrHusbandsName,
    required this.gotra,
    required this.caste,
    this.familyMembers,
  });

  Map<String, dynamic> toJson() => {
        'service_id': serviceId,
        'service_name': serviceName,
        'total_amount': totalAmount,
        'installments': installments,
        'installment_amount': installmentAmount,
        'name': name,
        'date_of_birth': dateOfBirth.toIso8601String(),
        'time_of_birth': timeOfBirth,
        'place_of_birth': placeOfBirth,
        'fathers_or_husbands_name': fathersOrHusbandsName,
        'gotra': gotra,
        'caste': caste,
        'family_members': familyMembers?.map((m) => m.toJson()).toList(),
      };
}
