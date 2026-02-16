import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/services/api_service.dart';

final subscriptionProvider = FutureProvider<bool>((ref) async {
  try {
    final token = await ApiService.getToken();
    if (token == null) return false;
    // TODO: Call API to check subscription status
    return false;
  } catch (_) {
    return false;
  }
});
