const AnimatedBorderline = () => {
  return (
    <div className="relative w-full" style={{ height: '56px', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>

      {/* Ambient bloom — wide soft glow centered on the line */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 100% at 50% 50%, rgba(222,62,130,0.07) 0%, rgba(93,169,221,0.05) 45%, transparent 100%)',
        }}
      />

      {/* Line layer */}
      <div className="relative w-full" style={{ height: '1px' }}>

        {/* Base static gradient — gives the line its tinted presence */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(20,64,102,0.18) 8%, rgba(222,62,130,0.45) 30%, rgba(93,169,221,0.55) 50%, rgba(222,62,130,0.45) 70%, rgba(20,64,102,0.18) 92%, transparent 100%)',
          }}
        />

        {/* Soft glow halo above/below the 1 px line */}
        <div
          className="absolute left-0 right-0"
          style={{
            top: '50%',
            height: '18px',
            transform: 'translateY(-50%)',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(222,62,130,0.18) 28%, rgba(93,169,221,0.14) 50%, rgba(222,62,130,0.18) 72%, transparent 100%)',
            filter: 'blur(7px)',
            pointerEvents: 'none',
          }}
        />

        {/* Primary shimmer — pink → white spark → blue */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            height: '100%',
            width: '28%',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(222,62,130,0.85) 28%, rgba(255,255,255,0.95) 50%, rgba(93,169,221,0.85) 72%, transparent 100%)',
            animation: 'shimmer-border 3.4s linear infinite',
          }}
        />

        {/* Secondary shimmer — offset half-cycle, subtler white glint */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            height: '100%',
            width: '18%',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.0) 20%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0.0) 80%, transparent 100%)',
            animation: 'shimmer-border 3.4s linear infinite',
            animationDelay: '1.7s',
          }}
        />

        {/* Centre jewel — tiny pulsing diamond */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: '5px',
            height: '5px',
            background: 'linear-gradient(135deg, #de3e82, #5da9dd)',
            transform: 'translate(-50%, -50%) rotate(45deg)',
            boxShadow: '0 0 8px 2px rgba(222,62,130,0.7), 0 0 16px 4px rgba(93,169,221,0.35)',
            animation: 'jewel-pulse 2.4s ease-in-out infinite',
          }}
        />
      </div>
    </div>
  );
};

export default AnimatedBorderline;