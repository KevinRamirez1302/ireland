import { useCallback } from 'react';

const generateSnowflakeStyle = (index: number) => {
    // Use a deterministic approach based on the index
    const left = `${(index * 2) % 100}%`;
    const animationDelay = `${(index * 0.1) % 5}s`;
    const animationDuration = `${2 + (index * 0.2) % 3}s`;

    return {
        left,
        animationDelay,
        animationDuration
    };
};

interface SnowflakeProps {
    index: number;
}

const Snowflake = ({ index }: SnowflakeProps) => {
    const style = generateSnowflakeStyle(index);
    
    return (
        <div
            className="snow-particle"
            style={style}
        />
    );
};

export const SnowEffect = () => {
    return (
        <div className="absolute inset-0 pointer-events-none">
            {[...Array(50)].map((_, i) => (
                <Snowflake key={i} index={i} />
            ))}
        </div>
    );
};