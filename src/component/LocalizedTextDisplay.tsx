import { LocalizedText } from '../providers/QuestionProvider';
import { useTranslation } from '../i18n/TranslationContext';

type LocalizedTextDisplayProps = {
    text: LocalizedText;
    className?: string;
    as?: 'strong' | 'span' | 'div';
};

export const LocalizedTextDisplay: React.FC<LocalizedTextDisplayProps> = ({
    text,
    className,
    as: Tag = 'span',
}) => {
    const { showTranslations } = useTranslation();

    return (
        <Tag className={className}>
            {text.es}
            {showTranslations && text.ru && (
                <div className="translation-text">{text.ru}</div>
            )}
        </Tag>
    );
};
