import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('BSLND Home')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text('Welcome to BSLND App'),
            const SizedBox(height: 16),
            TextButton(
              onPressed: () => context.go('/avdhan'),
              child: const Text('Avdhan'),
            ),
            TextButton(
              onPressed: () => context.go('/patrika'),
              child: const Text('Patrika'),
            ),
            TextButton(
              onPressed: () => context.go('/rahu-kaal'),
              child: const Text('Rahu Kaal'),
            ),
            TextButton(
              onPressed: () => context.go('/paath-services'),
              child: const Text('Paath Services'),
            ),
          ],
        ),
      ),
    );
  }
}
