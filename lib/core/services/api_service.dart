import 'package:http/http.dart' as http;
import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';

import '../config/app_config.dart';

class ApiService {
  static String get baseUrl => AppConfig.backendUrl;

  static const String _tokenKey = 'auth_token';

  static Future<String?> getToken() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString(_tokenKey);
  }

  static Future<void> setToken(String token) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_tokenKey, token);
  }

  static Future<void> clearToken() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_tokenKey);
  }

  static Future<Map<String, String>> get _headers async {
    final token = await getToken();
    return {
      'Content-Type': 'application/json',
      if (token != null) 'Authorization': 'Bearer $token',
    };
  }

  static Future<List<dynamic>> getAvdhanList() async {
    final response = await http.get(
      Uri.parse('$baseUrl/api/avdhan'),
      headers: await _headers,
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as List<dynamic>;
    }
    return [];
  }

  static Future<List<dynamic>> getPatrikaList() async {
    final response = await http.get(
      Uri.parse('$baseUrl/api/patrika'),
      headers: await _headers,
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as List<dynamic>;
    }
    return [];
  }

  static Future<List<dynamic>> getPatrikaPurchases(String userId) async {
    final response = await http.get(
      Uri.parse('$baseUrl/api/patrika/purchases?userId=$userId'),
      headers: await _headers,
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as List<dynamic>;
    }
    return [];
  }

  static Future<String> createPaathForm(Map<String, dynamic> data) async {
    final response = await http.post(
      Uri.parse('$baseUrl/api/paath-forms'),
      headers: await _headers,
      body: jsonEncode(data),
    );
    if (response.statusCode == 200 || response.statusCode == 201) {
      final body = jsonDecode(response.body) as Map<String, dynamic>?;
      return (body?['id'] ?? body?['formId'] ?? 'mock-form-id') as String;
    }
    throw Exception('Failed to create paath form: ${response.body}');
  }
}
