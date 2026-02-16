import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../data/models/avdhan_audio.dart';

class AvdhanPlayerPage extends StatelessWidget {
  final AvdhanAudio audio;

  const AvdhanPlayerPage({super.key, required this.audio});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(audio.title)),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text(audio.title),
            if (audio.description != null) Text(audio.description!),
            const SizedBox(height: 16),
            TextButton(
              onPressed: () => context.go('/avdhan'),
              child: const Text('Back to Avdhan'),
            ),
          ],
        ),
      ),
    );
  }
}
