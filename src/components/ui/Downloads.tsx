import type { Download } from '../../constants/site';
import Icon from './Icon';

/** The files on GitHub, each as a wide button. */
export default function Downloads({ files }: { files: Download[] }) {
	return (
		<ul className={`grid gap-3 ${files.length > 2 ? 'min-[860px]:grid-cols-3' : 'min-[620px]:grid-cols-2'}`}>
			{files.map(({ title, details, icon, href, isUsual }) => (
				<li key={href}>
					<a href={href} className={`flex h-full items-center gap-4 rounded border px-5 py-4 transition-colors ${isUsual ? 'border-accent bg-accent text-on-accent hover:border-accent-light hover:bg-accent-light' : 'border-edge bg-button hover:border-[#5b7788] hover:bg-raised'}`}>
						<Icon name={icon} size={30} />
						<span className="leading-snug">
							<b className="block text-lg font-bold">{title}</b>
							<span className={`text-[15px] ${isUsual ? '' : 'text-quiet'}`}>{details}</span>
						</span>
					</a>
				</li>
			))}
		</ul>
	);
}
