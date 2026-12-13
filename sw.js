// 迁移用 Service Worker：清空旧站（ELM TOWN）留下的缓存并自我注销。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
	event.waitUntil((async () => {
		const keys = await caches.keys();
		await Promise.all(keys.map((k) => caches.delete(k)));
		const regs = await self.registration.unregister();
		console.log('[sw] 已清理旧缓存并注销，regs=' + regs);
	})());
});
